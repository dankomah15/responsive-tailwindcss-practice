import React from "react";


const Navbar = () => {
  return (
    <section className="flex gap-8 flex-col md:flex flex-row md:text-left md:items-center">
      <div>
        <img src="./photo.jpg" alt="" className="w-full rounded-lg"/>

      </div>
      <div>
        <h1 className="text-4xl font-medium mb-2">Headline</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam quibusdam quia praesentium assumenda minus cupiditate voluptate, blanditiis rerum dolore, officiis maiores fugiat a libero corrupti non quisquam. Officiis, vitae sequi!</p>
      </div>
    </section>
  )
};
export default Navbar;
