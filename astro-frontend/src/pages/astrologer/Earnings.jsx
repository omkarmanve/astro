function Earnings() {

  return (
    <div className="bg-white p-10 rounded-3xl shadow-lg">

      <h1 className="text-3xl font-bold mb-10">
        Earnings
      </h1>

      <div className="grid grid-cols-3 gap-8">

        <div className="bg-yellow-500 text-white p-8 rounded-3xl">

          <h2 className="text-xl">
            Today
          </h2>

          <p className="text-4xl font-bold mt-4">
            ₹500
          </p>

        </div>

        <div className="bg-black text-white p-8 rounded-3xl">

          <h2 className="text-xl">
            This Week
          </h2>

          <p className="text-4xl font-bold mt-4">
            ₹3500
          </p>

        </div>

        <div className="bg-green-500 text-white p-8 rounded-3xl">

          <h2 className="text-xl">
            This Month
          </h2>

          <p className="text-4xl font-bold mt-4">
            ₹12000
          </p>

        </div>

      </div>

    </div>
  );
}

export default Earnings;