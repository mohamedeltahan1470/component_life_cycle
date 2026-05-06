import { Component } from "react";

interface IProps {}
interface IState {
  products: [];
}

class ProductPage extends Component<IProps, IState> {
  constructor(props: IProps) {
    super(props);

    this.state = {
      products: [],
    };

    console.log("from constructor");
  }
  componentDidMount() {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        this.setState({ products: data.products });
      });
  }
  componentDidUpdate(): void {
    console.log("componentdidupdate is update")
  }
  componentWillUnmount(): void {
    console.log("componentWillUnMount")
  }
  render() {
    return (
      <div>
        <h1>ProductPage</h1>
        {this.state.products.map(({id, title}:{id:number ; title:string}) => (
          <h6 key={id}>{title}</h6>
        ))}
      </div>
    );
  }
}
export default ProductPage;
