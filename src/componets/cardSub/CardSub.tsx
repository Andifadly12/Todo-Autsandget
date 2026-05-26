interface propsCardSub {
  title: string;
  color: string;
  status: string;
  onsubmit: () => void;
}
const CardSub = (props: propsCardSub) => {
  return (
    <>
      <div
        className="flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition p-5 rounded-2xl"
        onClick={props.onsubmit}
      >
        <span className="font-medium">{props.title}</span>
        <span className={`${props.color} font-semibold`}>{props.status}</span>
      </div>
    </>
  );
};

export default CardSub;
