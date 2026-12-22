import React, { useRef, useState } from 'react'
import { BiTrash } from 'react-icons/bi'



const Gold = ({ gold, setGold }) => {

    let highQuality = 12748
    let mediumQuality = 11686
    let lowQuality = 9561

    // let [gold, setGold] = useState([])
    let [selectedPrice, setSelectedPrice] = useState(0)
    let [seletedQuality, setSeletedQuality] = useState("")

    let inputGoldName = useRef(null)
    let inputGoldGram = useRef(null)


    function countGold() {


        let Name = inputGoldName.current.value.trim()
        let Gram = Number(inputGoldGram.current.value)
        let countId = 1

        let obj = {
            id: countId++,
            name: Name,
            gram: Gram,
            selectedPrice: selectedPrice,
            price: selectedPrice * Gram
        }
        if (Name !== "" && Gram !== "" && selectedPrice !== 0) {
            setGold([...gold, obj])
        } else {
            alert("Please enter all details")
        }
        inputGoldName.current.value = ""
        inputGoldGram.current.value = ""
        setSelectedPrice(0)

    }

    function Delete(index) {
        let update = gold.filter((v, i) => i !== index)
        setGold(update)
    }

    let total = gold.reduce((acc, count) => {
        return acc + Number(count.price)
    }, 0)
    let zakat = Math.floor(total * 0.025)
    return (
        <div className='calculator-page'>
            <div className='page-heading'><h1>Find Zakat of Gold</h1></div>
            <div className='quality-options'>
                <button className={`gold-Btn ${seletedQuality === "24k" ? "bg-green-600 text-white" : "bg-gray-300"}`} onClick={() => {
                    setSelectedPrice(highQuality)
                    setSeletedQuality("24k")

                }}>24k: ₹{highQuality}</button>
                <button className={`gold-Btn ${seletedQuality === "22k" ? "bg-green-600 text-white" : "bg-gray-300"}`} onClick={() => {
                    setSelectedPrice(mediumQuality)
                    setSeletedQuality("22k")
                }}>22k: ₹{mediumQuality}</button>
                <button className={`gold-Btn ${seletedQuality === "18k" ? "bg-green-600 text-white" : "bg-gray-300"}`} onClick={() => {
                    setSelectedPrice(lowQuality)
                    setSeletedQuality("18k")
                }}>18k: ₹{lowQuality}</button>
            </div>
            <h2 className='selected-quality'>Selected Quality: {seletedQuality + ` ₹` + selectedPrice}</h2>
            <div className='calculator-form'>
                <input type="text" ref={inputGoldName} placeholder='Enter gold name' />
                <input type="number" ref={inputGoldGram} placeholder='Enter gold gram' />
                <button onClick={countGold}>Check</button>
            </div>
            <div className='item-list'>
                {
                    gold.map((item, index) => {
                        return (
                            <div key={index}>
                                <p> <span>Gold name: {item.name}</span></p>
                                <p> <span>Gold wieght: {item.gram}</span> </p>
                                <p><span>Per gram gold price: {item.selectedPrice} / g</span></p>
                                <p> <span>Total gold price: ₹{item.price}</span> </p>
                                <BiTrash className='trash-icon' onClick={() => Delete(index)} />
                            </div>
                        )
                    })
                }
                <div className='summary-card'>
                    <div><span>Total amount</span><strong>₹{total}</strong></div>
                    <div><span>Zakat</span><strong>{zakat}</strong></div>
                </div>
            </div>
        </div >
    )
}

export default Gold
