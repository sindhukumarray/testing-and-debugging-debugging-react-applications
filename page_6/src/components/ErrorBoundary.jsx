import React from "react";
import "./ErrorBoundary.css";

class ErrorBoundary extends React.Component {

  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error, info) {
    console.log(error);
    console.log(info);
  }

  render() {

    if (this.state.hasError) {
      return (
        <div className="error">
          <h2>Something Went Wrong!</h2>
        </div>
      );
    }

    return this.props.children;

  }
}

export default ErrorBoundary;