interface CardHomeProps {
  title: string;
  count: number;
  color: string;
  colorTitle: string;
  colorcont: string;
}

const CardHome = (props: CardHomeProps) => {
  return (
    <div className="cardHome">
      <div className={`${props.color} p-8 rounded-3xl shadow-lg border`}>
        <p className={`${props.colorTitle}`}>{props.title}</p>
        <h2 className={`text-5xl font-bold mt-2 ${props.colorcont}`}>
          {props.count}
        </h2>
      </div>
    </div>
  );
};

export default CardHome;
