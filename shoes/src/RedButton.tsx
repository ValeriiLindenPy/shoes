



type Msg = {
    message: () => void;
};

const RedButton = ({message}: Msg) =>   {
    return (
        <>
            <button onClick={message} style={{"backgroundColor":"red"}}>
                Click
            </button>
        </>
    );
}


export default RedButton;