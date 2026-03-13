import type { Opinion, VoteValue } from '../types';
import { useTranslation } from 'react-i18next';
import { OpinionCard } from './OpinionCard';

interface FeedProps {
  opinions: Opinion[];
  votes: Record<string, VoteValue>;
  onVote: (opinionId: string, vote: Exclude<VoteValue, 0>) => void;
}

export function Feed({ opinions, votes, onVote }: FeedProps) {
  const { t } = useTranslation();

  if (opinions.length === 0) {
    return (
      <section className="empty-state panel">
        <p className="eyebrow">{t('noOpinionsYet')}</p>
        <h2>{t('startConversation')}</h2>
        <p>{t('emptyFeedDescription')}</p>
      </section>
    );
  }

  return (
    <section className="feed">
      {opinions.map((opinion) => (
        <OpinionCard
          key={opinion.id}
          opinion={opinion}
          currentVote={votes[opinion.id] ?? 0}
          onVote={onVote}
        />
      ))}
    </section>
  );
}
