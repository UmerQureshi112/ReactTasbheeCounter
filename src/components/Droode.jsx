const Droode = ({ call, counting }) => {
  return (
    <div className="tasbhee">
      <p
        onClick={() => {
          call("سبحان الله");
          counting("SUBHAN ALLAHA");
        }}
      >
        سبحان الله
      </p>
      <p
        onClick={() => {
          call("الحمدللہ");
          counting("ALLHAMDULILLAH");
        }}
      >
        الحمدللہ
      </p>
      <p
        onClick={() => {
          call("الله أكبر");
          counting("ALLAHAHUAKBER");
        }}
      >
        الله أكبر
      </p>
      <p
        onClick={() => {
          call("دیگر");
          counting("OTHER");
        }}
      >
        دیگر
      </p>
    </div>
  );
};

export default Droode;
