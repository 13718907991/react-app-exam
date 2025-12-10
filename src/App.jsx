import {Button} from "antd";
import {useState} from "react";
import axios from "axios";

function App() {
    const [num, setNum] = useState(0)
    const [exam, setExam] = useState('exam type')
    const [level, setLevel] = useState('hard level')
    const handleClick = async () => {
        let newNum
        if (num < 5) {
            newNum = num + 1
        } else {
            newNum = 1
        }
        setNum(newNum)
        const res = await axios.get(`https://vommkc9g02.execute-api.us-east-2.amazonaws.com/prod/my-resource?num=${newNum}`)
        setExam(res.data.Exam)
        setLevel(res.data.Level)
    }
    return (
        <div>
            <Button onClick={handleClick}>click here</Button><br/>
            <Button type={"dashed"}>{exam}</Button><br/>
            <Button type={"dashed"}>{level}</Button><br/>
            <Button type={"dashed"}>{num}</Button><br/>
        </div>
    )
}

export default App