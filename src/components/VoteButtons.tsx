import type { VoteValue } from '../types';
import { useTranslation } from 'react-i18next';

interface VoteButtonsProps {
  score: number;
  currentVote: VoteValue;
  onVote: (vote: Exclude<VoteValue, 0>) => void;
}

export function VoteButtons({ score, currentVote, onVote }: VoteButtonsProps) {
  const { t } = useTranslation();

  return (
    <div className="vote-box" aria-label="Vote controls">
      <button
        className={`vote-button ${currentVote === 1 ? 'active-up' : ''}`}
        type="button"
        aria-label={t('upvoteOpinion')}
        onClick={() => onVote(1)}
      >
        +
      </button>
      <span className="vote-score">{score}</span>
      <button
        className={`vote-button ${currentVote === -1 ? 'active-down' : ''}`}
        type="button"
        aria-label={t('downvoteOpinion')}
        onClick={() => onVote(-1)}
      >
        -
      </button>
    </div>
  );
}
