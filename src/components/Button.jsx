const Button = ({
  label,
  iconURL,
  children, variant = "default", className = "", ...props })  => {
    const baseStyles = "flex justify-center items-center gap-2 px-7 py-4 border rounded-3xl font-montserrat text-lg leading-none";
    const variants = {
    default: "bg-coral-red text-white border-coral-red",
    outline: "bg-white border-slate-gray text-slate-gray hover:bg-slate-gray hover:text-white",
    };
  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
      {label}

      {iconURL && (
        <img
          src={iconURL}
          alt='arrow right icon'
          className='ml-2 rounded-full bg-white w-5 h-5'
        />
      )}
     
    </button>
  );
};

export default Button;



