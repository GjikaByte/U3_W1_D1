import { Component } from "react";

export default class ButtonComponent extends Component {
  render() {
    const { label } = this.props;
    return <button>{label}</button>;
  }
}
