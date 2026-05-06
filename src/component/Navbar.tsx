interface IProps {
  setpage: (page:"home" | "product" | "about" |"useEffect") => void;
}

const Navbar = ({setpage}: IProps) => {
  return (
    <nav>
      <ul className="flex items-center justify-center space-x-3">
        <li className="underline cursor-pointer hover:text-indigo-500 duration-300" onClick={() => {
          setpage("home")
        }
        }>Home</li>
        <li className="underline cursor-pointer hover:text-indigo-500 duration-300" onClick={() => {
          setpage("product")
        }
        }>Products</li>
        <li className="underline cursor-pointer hover:text-indigo-500 duration-300" onClick={() => {
          setpage("about")
        }
        }>About Us</li>
            <li className="underline cursor-pointer hover:text-indigo-500 duration-300" onClick={() => {
          setpage("useEffect")
        }
        }>useEffect</li>
      </ul>
    </nav>
  )
}

export default Navbar;