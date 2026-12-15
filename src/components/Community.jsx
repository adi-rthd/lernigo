import { createContext, useContext, useEffect, useState } from 'react';
import { german } from '../study.js';

export const Community = createContext(null);

export function AskLink({ topic, children }) {
  const { setTopic } = useContext(Community);
  return <a className="text-button" href="#discussion" onClick={() => setTopic(topic)}>{children}</a>;
}

export function Discussion({ topic }) {
  return <section className="discussion">
    <div className="intro">
      <p className="kicker">Community</p>
      <h1>Ask a learner</h1>
      <p>Share the sentence and point out the part that puzzles you.</p>
    </div>
    <Feed path="lernigoQuestions" kind="question" topic={topic} />
  </section>;
}

export function WordExamples({ card }) {
  const [open, setOpen] = useState(false);
  return <details className="word-examples" onToggle={event => setOpen(event.currentTarget.open)}>
    <summary>Read &amp; share sentences</summary>
    {open && <Feed key={card.id} path={'lernigoExamples/' + card.id + '/sentences'}
      kind="sentence" word={german(card)} />}
  </details>;
}

export function ChapterExamples({ chapter }) {
  // Stable chapter namespace within the existing 16-hex example keys.
  const key = 'c0de' + chapter.toString(16).padStart(12, '0');
  return <Feed path={'lernigoExamples/' + key + '/sentences'} kind="sentence" />;
}

function Feed({ path, kind, word, topic }) {
  const { user, api, signIn } = useContext(Community);
  const [posts, setPosts] = useState(null);
  const [unavailable, setUnavailable] = useState(false);
  const [error, setError] = useState('');
  const [body, setBody] = useState(topic ? topic + ' — ' : '');
  const [pending, setPending] = useState(false);
  const question = kind === 'question';
  const sentence = kind === 'sentence';
  const action = question ? 'Ask a question' : sentence ? 'Share sentence' : 'Post reply';

  useEffect(() => {
    if (!user || !api) return;
    return api.watchPosts(path, setPosts, () => setUnavailable(true));
  }, [api, path, user]);

  if (!user) return <button type="button" className="outline" onClick={signIn}>
    Sign in to {sentence ? 'share sentences' : 'join the discussion'}
  </button>;
  if (unavailable || !api) return <p role="alert">Community posts are unavailable. Try again later.</p>;

  async function submit(event) {
    event.preventDefault();
    if (pending || body.trim().length < 3) return;
    setPending(true);
    setError('');
    try {
      await api.publish(path, body.trim());
      setBody('');
    } catch {
      setError('Couldn’t publish. Your draft is still here.');
    } finally {
      setPending(false);
    }
  }

  return <div className="community-feed">
    <form onSubmit={submit} className="composer">
      <label>{sentence ? (word ? 'Use ' + word + ' in a sentence' : 'Share your own German example') : question ? 'Your question' : 'Your reply'}
        <textarea value={body} disabled={pending} onChange={event => setBody(event.target.value)}
          placeholder={question ? 'Why is it “mit dem Zug” and not “mit den Zug”?' : undefined}
          maxLength={sentence ? 240 : 500} rows={2} required />
      </label>
      <div className="session-line">
        <small>Visible to signed-in learners</small>
        <button className="primary" disabled={pending || body.trim().length < 3}>{pending ? 'Posting…' : action}</button>
      </div>
      {error && <p role="alert">{error}</p>}
    </form>
    {!posts ? <p role="status">Loading…</p> : !posts.length && <p className="field-hint">
      {question ? 'Start the first discussion.' : sentence ? 'Be the first to share an example.' : 'No replies yet.'}
    </p>}
    {posts?.map(post => <Post key={post.id} {...{ post, path, question, sentence }} />)}
  </div>;
}

function Post({ post, path, question, sentence }) {
  const { user, api } = useContext(Community);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(false);
  const mine = user.uid === post.author;
  return <article className="learner-post">
    <div className="session-line">
      <small>{mine ? 'You' : 'Learner ' + post.author.slice(0, 4)} · {post.createdAt?.toDate().toLocaleDateString() ?? 'Sending…'}</small>
      {mine && <button type="button" className="text-button" onClick={async () => {
        if (!window.confirm(question ? 'Remove this discussion and hide its replies?' : 'Delete this post?')) return;
        try {
          await api.removePost(path, post.id);
        } catch {
          setError(true);
        }
      }}>Delete</button>}
    </div>
    {error && <p role="alert">Delete failed. Try again.</p>}
    <p lang={sentence ? 'de' : undefined}>{post.body}</p>
    {question && <button type="button" className="text-button" aria-expanded={open}
      onClick={() => setOpen(!open)}>{open ? 'Hide replies' : 'Read replies or respond →'}</button>}
    {open && <Feed path={path + '/' + post.id + '/replies'} kind="reply" />}
  </article>;
}
