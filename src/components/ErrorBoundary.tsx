import { Component } from "react";
import type { ReactNode } from "react";
interface Props {
    children: ReactNode;
    fallback: (error: Error, reserError: () => void) => ReactNode;

}

interface State {
    hasError: boolean;
    error: Error | null;
}

export default class ErrorBoundary extends Component <Props, State> {
    public state: State = {hasError: false, error: null};
    static getDerivedStateFromError(error: Error): State{
        return {hasError: true, error};
    }
    componentDidCatch(error: Error, errorInfo: unknown) {
        console.error("ErrorBoundary caught:", error, errorInfo);
        
    }
    private resetError = () => {
        this.setState({hasError: false, error: null });
    };
    render() {
        if (this.state.hasError && this.state.error) {
            return this.props.fallback(this.state.error, this.resetError);
        }
        return this.props.children;
    }
}
