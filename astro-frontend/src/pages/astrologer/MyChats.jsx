function MyChats() {

  return (
    <div className="bg-white p-10 rounded-3xl shadow-lg">

      <h1 className="text-3xl font-bold mb-10">
        My Chats
      </h1>

      <div className="space-y-5">

        <div className="p-5 border rounded-2xl flex justify-between items-center">

          <div>
            <h2 className="font-bold">
              Rahul Sharma
            </h2>

            <p className="text-gray-500">
              Hi Guruji
            </p>
          </div>

          <button className="bg-green-500 text-white px-5 py-2 rounded-xl">
            Open Chat
          </button>

        </div>

      </div>

    </div>
  );
}

export default MyChats;