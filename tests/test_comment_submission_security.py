"""Live public-access regression tests; run after creating approved test fixtures."""
import json
import os
import unittest
from pathlib import Path
import requests

ROOT = Path(__file__).resolve().parents[1]
CONFIG = dict(os.environ)
env_file = ROOT / '.env'
if env_file.exists():
    for line in env_file.read_text().splitlines():
        if line.startswith('VITE_SUPABASE_') and '=' in line:
            key, value = line.split('=', 1)
            CONFIG.setdefault(key, value.strip().strip('"').strip("'"))

PAGE = '/__security-comment-test'
PARENT = 'e127e41a-620f-4dbb-abbe-e3d5bca43828'
HIDDEN_PARENT = 'd7bc8589-09ab-4d76-a81d-73b274e6cf08'

def request(method, payload=None, query=''):
    url = CONFIG['VITE_SUPABASE_URL'] + '/rest/v1/page_comments' + query
    headers = {'apikey': CONFIG['VITE_SUPABASE_PUBLISHABLE_KEY'],
               'Content-Type': 'application/json', 'Prefer': 'return=minimal'}
    response = requests.request(method, url, json=payload, headers=headers, timeout=20)
    return response.status_code, response.content

class CommentSubmissionSecurity(unittest.TestCase):
    def submit(self, **overrides):
        row = {'page_path': PAGE, 'author_name': 'Security regression test',
               'message': 'Valid pending test comment', 'hidden_flag': True}
        row.update(overrides)
        status, body = request('POST', row)
        if status == 401:
            self.assertEqual(json.loads(body)['code'], '42501')
        return status

    def test_public_comment_must_await_approval(self):
        self.assertEqual(self.submit(hidden_flag=False), 401)

    def test_valid_pending_comment_is_accepted(self):
        self.assertEqual(self.submit(), 201)

    def test_name_limit_is_80(self):
        self.assertEqual(self.submit(author_name='N' * 80), 201)
        self.assertEqual(self.submit(author_name='N' * 81), 401)

    def test_message_limit_is_2000(self):
        self.assertEqual(self.submit(message='M' * 2000), 201)
        self.assertEqual(self.submit(message='M' * 2001), 401)

    def test_blank_name_is_rejected(self):
        self.assertEqual(self.submit(author_name='   '), 401)

    def test_blank_message_is_rejected(self):
        self.assertEqual(self.submit(message='   '), 401)

    def test_external_page_path_is_rejected(self):
        self.assertEqual(self.submit(page_path='https://example.com/'), 401)

    def test_protocol_relative_page_path_is_rejected(self):
        self.assertEqual(self.submit(page_path='//example.com/'), 401)

    def test_reply_to_same_page_approved_comment_is_allowed(self):
        self.assertEqual(self.submit(reply_to=PARENT), 201)

    def test_reply_to_other_page_is_rejected(self):
        self.assertEqual(self.submit(reply_to=PARENT, page_path=PAGE + '-other'), 401)

    def test_reply_to_unapproved_comment_is_rejected(self):
        self.assertEqual(self.submit(reply_to=HIDDEN_PARENT), 401)

    def test_pending_comments_remain_private(self):
        status, body = request('GET', query='?select=id&hidden_flag=eq.true&page_path=eq.' + PAGE)
        self.assertEqual(status, 200)
        self.assertEqual(json.loads(body), [])

if __name__ == '__main__':
    unittest.main()