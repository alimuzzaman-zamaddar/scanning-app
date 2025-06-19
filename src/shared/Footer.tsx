import Container from "./Container";

const Footer = () => {
  return (
    <footer className="bg-[#000] lg:py-[75px] py-10  lg:px-4 px-4">
      <Container>
        <div className="lg:flex justify-between lg:pb-[120px] pb-12 border-b border-[#3D3D3D]">
          <div className="xl:flex lg:flex flex-wrap gap-x-12">
            <ul>
              <li className="text-[#B8B8B8] font-inter lg:text-[18px] md:text-[16px] font-semibold pb-1">
                Quick Link
              </li>
              <li>
                <a
                  href="#nav"
                  className="text-[#B8B8B8] font-inter lg:text-[18px] md:text-[16px] font-normal cursor-pointer hover:text-[#76B6F3] hover:underline hover:font-medium duration-300 transition-all ease-in-out"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#smartway"
                  className="text-[#B8B8B8] font-inter lg:text-[18px] md:text-[16px] font-normal cursor-pointer hover:text-[#76B6F3] hover:underline hover:font-medium duration-300 transition-all ease-in-out"
                >
                  How it works
                </a>
              </li>
              <li>
                <a
                  href="#feature"
                  className="text-[#B8B8B8] font-inter lg:text-[18px] md:text-[16px] font-normal cursor-pointer hover:text-[#76B6F3] hover:underline hover:font-medium duration-300 transition-all ease-in-out"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="text-[#B8B8B8] font-inter lg:text-[18px] md:text-[16px] font-normal cursor-pointer hover:text-[#76B6F3] hover:underline hover:font-medium duration-300 transition-all ease-in-out"
                >
                  FAQ
                </a>
              </li>
            </ul>
            <ul className="flex flex-col gap-[10px] lg:mt-0 mt-5">
              <li className="text-[#B8B8B8] font-inter lg:text-[18px] md:text-[16px] font-semibold pb-1">
                Contact
              </li>
              <li className="text-[#B8B8B8] font-inter lg:text-[18px] md:text-[16px] font-normal cursor-pointer hover:text-[#76B6F3] hover:underline hover:font-medium duration-300 transition-all ease-in-out">
                support@xeltrasoftware.com
              </li>
              <li className="text-[#B8B8B8] font-inter lg:text-[18px] md:text-[16px] font-normal cursor-pointer hover:text-[#76B6F3] hover:underline hover:font-medium duration-300 transition-all ease-in-out">
                +0125 356 2536 15
              </li>
            </ul>
            <ul className="flex flex-col gap-[10px] lg:mt-0 mt-5 ">
              <li className="text-[#B8B8B8] font-inter lg:text-[18px] md:text-[16px] font-semibold pb-1">
                Location
              </li>
              <li className="text-[#B8B8B8] font-inter lg:text-[18px] md:text-[16px] font-normal cursor-pointer hover:text-[#76B6F3] hover:underline hover:font-medium duration-300 transition-all ease-in-out w-[250px]">
                12794 W Washington Blv Los Angeles, CA 90066
              </li>
            </ul>
          </div>
          <div className="">
            <h3 className="text-[#FFF] xl:text-[54px] text-[25px] font-popins font-extrabold lg:mt-0 mt-5">
              Join our newsletter
            </h3>
            <p className="font-popins text-[18px] text-[#ADADAD] font-normal pt-3 pb-5">
              Stay updated on the latest ammo deals and new retailers
            </p>
            <div className="flex gap-x-5 relative w-full">
              <input
                type="search"
                placeholder="Email address"
                className="text-[#FFF] lg:text-[24px] text-[18px] font-popins font-normal bg-[#201D1D] w-full px-[30px] py-5 rounded-[10px] border-none outline-0"
              />
              <button
                className="px-[20px] h-[46px] border border-[#52ABFF] rounded-[10px] font-inter text-[16px] hover:bg-[#FFF] hover:text-[#52ABFF] 
      font-semibold bg-[#76B6F3] text-[#FFF] transition-all duration-300 cursor-pointer absolute top-1/2 right-5 -translate-y-1/2"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
        <div className="xl:flex justify-between lg:pt-[40px] pt-5 lg:pb-[70px] pb-10 items-baseline-last">
          <div className="">
            <h5 className="font-inter font-extrabold text-[24px] text-[#FFF] xl:text-start text-center">
              TextSentry
            </h5>
            <p className="xl:text-[18px] text-[16px] font-inter font-normal text-[#B8B8B8] xl:w-[800px] w-full pt-1 xl:text-start text-center">
              We’re on a mission to help businesses, professionals, and teams
              detect fraud before it causes real damage. With AI-powered
              analysis of documents and emails, we make it easy to identify
              suspicious content, reduce risks, and make smarter
              decisions—safely and securely.
            </p>
          </div>
          <ul className="xl:flex gap-x-5 xl:text-start text-center xl:mt-0 mt-5">
            <li className="font-inter text-[14px] text-[#B8B8B8] font-normal cursor-pointer">
              Private Policy
            </li>
            <li className="font-inter text-[14px] text-[#B8B8B8] font-normal cursor-pointer">
              Terms and condition
            </li>
            <li className="font-inter text-[14px] text-[#B8B8B8] font-normal xl:text-right cursor-pointer">
              © 2025 project automate
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
