import { useIsFriend } from '@/pages/move-in/hooks';
import { FriendCardActions } from './friend-card-actions';
import { OwnCardActions } from './own-card-actions';

export function CardActions() {
  const isFriend = useIsFriend();
  if (isFriend) return <FriendCardActions />;

  return <OwnCardActions />;
}
