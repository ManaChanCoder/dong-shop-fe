const Catalog = () => {
  return (
    <div className="max-sm:p-5 p-10 mt-20">
      <h1 className="max-sm:text-left max-sm:text-3xl text-4xl font-semibold text-center capitalize mb-3">
        contact us and get-e-catalog & shop price
      </h1>
      <span className="max-sm:text-left block opacity-75 text-center">
        Just leave your email or phone number in the ocntact form so we can send
        you a free quote for our wide range of designs!
      </span>

      <form action="#" className="mt-15">
        <div className="flex max-sm:flex-col flex-row gap-5">
          <div className="max-sm:w-full w-1/2 flex flex-col gap-5">
            <input
              type="text"
              placeholder="* Name"
              className="border px-5 py-3 border-blue-100"
            />
            <input
              type="text"
              placeholder="* Phone number"
              className="border px-5 py-3 border-blue-100"
            />
          </div>
          <div className="max-sm:w-full w-1/2 flex flex-col gap-5">
            <input
              type="text"
              placeholder="* Email"
              className="border px-5 py-3 border-blue-100"
            />
            <input
              type="text"
              placeholder="* Company"
              className="border px-5 py-3 border-blue-100"
            />
          </div>
        </div>
        <textarea
          name=""
          id=""
          className="w-full my-5 border px-5 py-3 border-blue-100"
          rows={5}
          placeholder="* Content"
        ></textarea>
        <div className="flex justify-center">
          <button className="px-10 cursor-pointer hover:scale-95 duration-75 py-3 uppercase rounded-sm bg-(--submit-btn) text-white">
            Send Inquiry Now
          </button>
        </div>
      </form>
    </div>
  );
};

export default Catalog;
