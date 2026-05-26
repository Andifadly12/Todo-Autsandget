interface propsImageProfile {
  image: string;
  nama: string;
  jabatan: string;
}

const ImageProfile = (props: propsImageProfile) => {
  return (
    <>
      <img
        src={props.image}
        className="w-28 h-28 rounded-full mx-auto mb-4 border-4 border-white/20"
      />
      <h3 className="text-2xl font-semibold">{props.nama}</h3>
      <p className="text-slate-300 text-sm mt-1">{props.jabatan}</p>
    </>
  );
};

export default ImageProfile;
