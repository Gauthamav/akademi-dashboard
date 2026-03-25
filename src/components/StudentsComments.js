import CommentCard from './CommentCard';

export default function StudentComment() {
  return (
    <div className="max-w-[337px] ">
      <h3 className="text-h3 font-bold text-[#303972] pb-8 ">Student Comments</h3>
      <div className='flex flex-col gap-5'>
      <CommentCard></CommentCard>
      <CommentCard></CommentCard>
      <CommentCard></CommentCard>
      </div>
    </div>
  );
}
