import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Feed } from './components/Feed';
import { NicknameGate } from './components/NicknameGate';
import { PostForm } from './components/PostForm';
import type { Opinion, VoteValue } from './types';
import { generateNickname } from './utils/nickname';
import {
  loadNickname,
  loadOpinions,
  loadVotes,
  saveNickname,
  saveOpinions,
  saveVotes,
} from './utils/storage';

function App() {
  const { i18n, t } = useTranslation();
  const [isReady, setIsReady] = useState(false);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [nickname, setNickname] = useState('');
  const [draftNickname, setDraftNickname] = useState('');
  const [opinions, setOpinions] = useState<Opinion[]>([]);
  const [votes, setVotes] = useState<Record<string, VoteValue>>({});

  useEffect(() => {
    const storedNickname = loadNickname();
    setNickname(storedNickname);
    setDraftNickname(storedNickname || generateNickname());
    setOpinions(loadOpinions());
    setVotes(loadVotes());
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (isReady) {
      saveOpinions(opinions);
    }
  }, [isReady, opinions]);

  useEffect(() => {
    if (isReady) {
      saveVotes(votes);
    }
  }, [isReady, votes]);

  const sortedOpinions = useMemo(
    () =>
      [...opinions].sort((left, right) => {
        if (right.score === left.score) {
          return right.createdAt - left.createdAt;
        }

        return right.score - left.score;
      }),
    [opinions],
  );

  const handleNicknameSave = (nextNickname: string) => {
    setNickname(nextNickname);
    setDraftNickname(nextNickname);
    saveNickname(nextNickname);
  };

  const handleGenerateNickname = () => {
    setDraftNickname(generateNickname());
  };

  const activeLanguage = i18n.resolvedLanguage === 'pt-BR' ? 'pt-BR' : 'en';

  const handlePost = (text: string) => {
    const newOpinion: Opinion = {
      id: crypto.randomUUID(),
      text,
      author: nickname,
      score: 0,
      createdAt: Date.now(),
    };

    setOpinions((currentOpinions) => [newOpinion, ...currentOpinions]);
    setIsPostModalOpen(false);
  };

  const handleVote = (opinionId: string, nextVote: Exclude<VoteValue, 0>) => {
    const previousVote = votes[opinionId] ?? 0;
    const appliedVote = previousVote === nextVote ? 0 : nextVote;
    const scoreDelta = appliedVote - previousVote;

    setVotes((currentVotes) => ({
      ...currentVotes,
      [opinionId]: appliedVote,
    }));

    setOpinions((currentOpinions) =>
      currentOpinions.map((opinion) =>
        opinion.id === opinionId
          ? { ...opinion, score: opinion.score + scoreDelta }
          : opinion,
      ),
    );
  };

  if (!nickname) {
    return (
      <NicknameGate
        initialValue={draftNickname}
        onSave={handleNicknameSave}
        onGenerate={handleGenerateNickname}
      />
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-block">
          <p className="brand-mark">{t('appTitle')}</p>
          <p className="brand-note">{t('brandNote')}</p>
        </div>
        <div className="topbar-controls">
          <span className="header-nickname">@{nickname}</span>
          <div className="language-switcher" aria-label={t('languageSwitcher')}>
            <button
              className={`language-button ${activeLanguage === 'pt-BR' ? 'is-active' : ''}`}
              type="button"
              onClick={() => void i18n.changeLanguage('pt-BR')}
            >
              {t('languagePortuguese')}
            </button>
            <span className="language-divider" aria-hidden="true">
              |
            </span>
            <button
              className={`language-button ${activeLanguage === 'en' ? 'is-active' : ''}`}
              type="button"
              onClick={() => void i18n.changeLanguage('en')}
            >
              {t('languageEnglish')}
            </button>
          </div>
          <button
            className="header-control"
            type="button"
            onClick={() => handleNicknameSave(generateNickname())}
          >
            {t('switchNickname')}
          </button>
        </div>
      </header>

      <main className="content-grid">
        <section className="feed-shell">
          <div className="feed-header">
            <div>
              <p className="eyebrow">{t('liveOpinions')}</p>
              <h1 className="feed-title">{t('feedTitle')}</h1>
            </div>
            <p className="feed-deck">{t('feedDeck')}</p>
          </div>
          <div className="feed-toolbar">
            <div className="feed-summary">
              <span>{t('opinionsCount', { count: sortedOpinions.length })}</span>
              <span>{t('rankedLive')}</span>
            </div>
            <button
              className="primary-button feed-post-button"
              type="button"
              onClick={() => setIsPostModalOpen(true)}
            >
              {t('postOpinion')}
            </button>
          </div>
          <Feed opinions={sortedOpinions} votes={votes} onVote={handleVote} />
        </section>
      </main>

      {isPostModalOpen ? (
        <PostForm
          nickname={nickname}
          onClose={() => setIsPostModalOpen(false)}
          onPost={handlePost}
        />
      ) : null}
    </div>
  );
}

export default App;
