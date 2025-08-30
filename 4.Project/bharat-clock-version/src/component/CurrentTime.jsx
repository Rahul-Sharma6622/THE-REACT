let CurrentTime = () => {
    let time = new Date();


    return <p>
        this is current time and date : {time.toLocaleDateString()} -{" "}
        {time.toLocaleTimeString()}
    </p>
}
export default CurrentTime;