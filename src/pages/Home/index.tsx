// Images
import features1 from "/features-1.png";
import features2 from "/features-2.png";
import features3 from "/features-3.png";
import features4 from "/features-4.png";

const featuresList = [
  { label: "Responsive", srcImg: features1 },
  { label: "Learning", srcImg: features2 },
  { label: "Optimal UX/UI", srcImg: features3 },
  { label: "Multidirectional", srcImg: features4 },
];

function Home() {
  return (
    <div>
      <div className="w-[80%] mx-auto text-center">
        <h2 className="text-[50px] font-semibold leading-[1.2]">
          Bài tập F8 Day 51
        </h2>
      </div>

      <div className="w-[90%] mx-auto rounded-[271px] border-2 border-[#161616] bg-[#fdfdfb] px-[150px] py-[60px] mt-[5rem]">
        <h3 className="text-center text-[40px] font-semibold">
          What will you get?
        </h3>
        <div className="flex flex-wrap gap-[3rem] items-center justify-between mt-[3rem]">
          {featuresList &&
            featuresList.map((item) => (
              <div key={item.label} className="flex flex-col items-center">
                <img
                  className="w-[140px] h-[140px] object-contain"
                  src={item.srcImg}
                  alt=""
                />
                <span className="text-[20px] font-semibold mt-[2rem]">
                  {item.label}
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
export default Home;
