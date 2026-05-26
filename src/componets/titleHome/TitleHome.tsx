interface props {
  Title: string;
  SubTitle: string;
}

const TitleHome = (items: props) => {
  return (
    <>
      <div className="mb-10">
        <h1 className="text-5xl font-bold text-slate-800">{items.Title}</h1>
        <p className="text-slate-500 mt-3 text-lg">{items.SubTitle}</p>
      </div>
    </>
  );
};

export default TitleHome;
