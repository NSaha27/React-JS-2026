function Footer({company}){
  return <footer className="">
    <div className=""></div>
    <div className="">
      <h4 className="">copyright {company}, {new Date().getFullYear()}</h4>
    </div>
    <div className=""></div>
  </footer>
};

export default Footer;