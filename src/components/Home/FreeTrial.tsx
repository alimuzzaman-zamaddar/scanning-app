import Container from "../../shared/Container";

const FreeTrial = () => {
  return (
    <section id="free-trial" className="bg-[#003072] lg:py-[160px] py-[40px] 2xl:px-0 px-4">
      <Container>
        <h2 className="font-popins lg:text-[64px] md:text-[35px] text-[25px] text-[#FFF] font-extrabold lg:leading-[84px] text-center">
          Start your free 7-day trial and get your documents signed right now!
        </h2>
        <p className="text-[#CDCDCD] font-popins lg:text-[24px] text-[18px] text-center font-normal pt-5 pb-[60px]">
          Protect your business communications and documents from
          fraud—automatically.
        </p>
        <div className="lg:flex justify-center gap-x-5">
          <input
            type="search"
            placeholder="Email address"
            id=""
            className="placeholder-text-[#ACB1B7] lg:text-[24px] text-[20px] font-popins font-normal bg-[#FFF] lg:w-[500px] w-full px-[30px] py-5 rounded-[10px] border-none outline-0"
          />
          <button
            className="lg:px-[35px] px-[25px] lg:w-[250px] w-full lg:py-[20px] py-[10px] border border-[#52ABFF] rounded-[10px] font-inter lg:text-[24px] text-[20px] hover:bg-[#FFF] hover:text-[#52ABFF]
                     font-semibold bg-[#52ABFF] text-[#FFF] transition-all duration-300 cursor-pointer lg:mt-0 mt-5"
          >
            Submit
          </button>
        </div>
      </Container>
    </section>
  );
};

export default FreeTrial;
