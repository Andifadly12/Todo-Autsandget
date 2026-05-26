interface propsChekbox {
  name: string;
}

const ChekBox = ({ name }: propsChekbox) => {
  return (
    <>
      <label className="flex items-center gap-2">
        <input type="checkbox" />
        {name}
      </label>
    </>
  );
};

export default ChekBox;
