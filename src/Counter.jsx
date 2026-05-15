import React, { useState } from 'react'
import { Button } from 'react-bootstrap'


function Counter() {

    //state
    const [counter, setCounter] = useState(0)

    function increment() {
        setCounter(counter + 1)
    }

    function decrement() {
        if (counter > 0) {
            setCounter(counter - 1)
        }

    }

    function reset() {
        setCounter(0)
    }

    return (
        <div>
            <div className='container border p-3' style={{ marginTop: "200px" }}>
                <div className="text-center">
                    <h1 className='text-info fw-bolder'>Counter Application</h1>
                    <h1 className='fw-bolder'>{counter}</h1>
                </div>
                <div className="text-center">
                    <Button variant="warning" onClick={decrement} className="m-2">Decrement</Button>
                    <Button variant="danger" onClick={reset} className="m-2">Reset</Button>
                    <Button variant="success" onClick={increment} className="m-2">Increment</Button>



                </div>

            </div>

        </div>
    )
}

export default Counter
