ALTER POLICY "Anyone can post a comment" ON public.page_comments
WITH CHECK (
  hidden_flag = true
  AND char_length(btrim(author_name)) BETWEEN 1 AND 80
  AND char_length(btrim(message)) BETWEEN 1 AND 2000
  AND char_length(page_path) BETWEEN 1 AND 2048
  AND page_path ~ '^/([^/[:space:]][^[:space:]]*)?$'
  AND (
    reply_to IS NULL
    OR EXISTS (
      SELECT 1
      FROM public.page_comments AS parent_comment
      WHERE parent_comment.id = page_comments.reply_to
        AND parent_comment.page_path = page_comments.page_path
        AND parent_comment.hidden_flag = false
    )
  )
);