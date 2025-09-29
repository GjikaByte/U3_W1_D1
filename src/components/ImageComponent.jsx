import { Component } from "react";

export default class ImageComponent extends Component {
  render() {
    const { src, alt } = this.props;
    return <img src={src} alt={alt} />;
  }
}
