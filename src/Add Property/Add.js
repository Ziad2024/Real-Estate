import { Form } from "./Form"
import { Header } from "./Header"
import { Leftside } from "./Leftside"

export const Add = () => {

  return (
     <div className=" w-full h-screen ">
        <div className="flex h-full w-full">
          <div className="flex-1">
            <Leftside />
          </div>
          <div className="w-full flex flex-col mt-24 sm:ml-[75px]">
            <div className=" w-full">
              <Header/>
            </div>
            <div className="lg:w-[800px] md:w-[600px] sm:w-[400px] px-4 w-full mx-auto  flex-1">
              <Form />
            </div>
          </div>
        </div>
     </div>
  //    <div className=" flex h-[200vh]">
  //    {/* Sidebar */}
  //    <div
  //      className={`fixed top-0 left-0 w-64 h-full bg-gray-800 text-white transition-transform transform ${
  //        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
  //      } md:translate-x-0`}
  //    >
  //      <div className="p-4 text-xl font-bold">Sidebar</div>
  //      <ul>
  //        <li className="p-4">Link 1</li>
  //        <li className="p-4">Link 2</li>
  //        <li className="p-4">Link 3</li>
  //      </ul>
  //    </div>
 
  //    {/* Main content */}
  //    <div className="flex flex-col w-full md:ml-64  ">
  //      {/* Header */}
  //      <div className="fixed top-0 left-0 w-full bg-gray-900 text-white p-4 md:ml-64 transition-all duration-200">
  //        <div className="flex justify-between items-center">
  //          <div className="text-xl font-bold">Header</div>
  //          <button
  //            className="md:hidden"
  //            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
  //          >
  //            Menu
  //          </button>
  //        </div>
  //      </div>
 
  //      {/* Content */}
  //      <div className="flex-1 p-4 mt-16">
  //        <h1 className="text-2xl font-bold">Content</h1>
  //        <p className="mt-4">
  //          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
  //          fermentum leo quis enim bibendum, et cursus odio eleifend.
  //        </p>
  //        {/* Add more content here */}
  //      </div>
  //    </div>
  //  </div>

  )
}
