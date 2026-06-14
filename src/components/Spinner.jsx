const Spinner = ({ text = "", size = "5em" }) => {
    const header = text ? <h4 className="text-slate-500 text-sm">{text}</h4> : null;

    return (
        <div className="spinner">
            {header}
            <div className="loader" style={{ height: size, width: size }} />
        </div>
    );
};

export default Spinner;
