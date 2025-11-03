
import Button from "./Button";

function Navbar() {

  
  return (
    <div className="flex justify-between items-center bg-slate-800 p-4 w-100% text-white">
      <div className="ml-10  text-2xl font-bold">
        <h1>Nishant verma</h1>
      </div>

      <div className="flex gap-10 items-center mr-10">
        <Button text="Home" />
        <Button text="Courses" />
        <Button text="About Us" />
        <Button text="Contact" />   
      </div>
      
    </div>
  )
}

export default Navbar
