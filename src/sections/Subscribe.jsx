import Button from "../components/Button"

const Subscribe = () => {
  return (
    <section id="contact-us" className="max-container flex flex-col justify-between items-center max-lg:flex-col gap-10">
      <h3 className="text-4xl text-center font-bold leading-[68px] max-lg:max-w-md font-palaquin">Sign Up for 
        <span className="text-coral-red"> Updates</span> & Newsletter
      </h3>
      <div className="mt-12 relative border-2 border-slate-gray rounded-full p-2 max-lg:text-[2px]">
        <input type="text" 
               placeholder="subscribe@nike.com"
               className="input  height-12 w-[1000px] max-lg:w-[500px] max-sm:w-[350px] rounded-full px-5 py-4 font-montserrat text-slate-gray placeholder:text-slate-gray "
        
        />
        <div>
          <Button label="Sign Up" variant="default" className="absolute top-[50%] transform translate-y-[-50%]  right-2">

          </Button>
        </div>
      </div>
    </section>
  )
}

export default Subscribe