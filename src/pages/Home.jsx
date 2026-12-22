
import React from 'react'

const Home = ({ cash, gold, silver }) => {

    // Cash Total
    let cashTotal = cash.reduce((acc, item) => {
        return acc + Number(item.cash)
    }, 0)

    // Gold Total
    let goldTotal = gold.reduce((acc, item) => {
        return acc + Number(item.price)
    }, 0)

    // Silver Total
    let silverTotal = silver.reduce((acc, item) => {
        return acc + Number(item.price)
    }, 0)

    // Zakat Calculation
    let cashZakat = Math.floor(cashTotal * 0.025)
    let goldZakat = Math.floor(goldTotal * 0.025)
    let silverZakat = Math.floor(silverTotal * 0.025)

    // Grand Total
    let grandTotal = cashTotal + goldTotal + silverTotal

    let totalZakat = Math.floor(grandTotal * 0.025)

    return (
        <div className='home-page'>
            <section className='summary-card-home asset-card cash-card'>
                <h1>Cash Details</h1>
                <div className='asset-list'>
                    {cash.map((item, index) => (
                        <p key={index}>
                            <span>{item.name}</span>
                            <strong>₹{item.cash}</strong>
                        </p>
                    ))}
                </div>
                <div className='asset-totals'>
                    <div><span>Cash Total</span><strong>₹{cashTotal}</strong></div>
                    <div><span>Cash Zakat</span><strong>₹{cashZakat}</strong></div>
                </div>
            </section>

            <section className='summary-card-home asset-card gold-card'>
                <h1>Gold Details</h1>
                <div className='asset-list'>
                    {gold.map((item, index) => (
                        <p key={index}>
                            <span>{item.name} · {item.gram} Gram</span>
                            <strong>₹{item.price}</strong>
                        </p>
                    ))}
                </div>
                <div className='asset-totals'>
                    <div><span>Gold Total</span><strong>₹{goldTotal}</strong></div>
                    <div><span>Gold Zakat</span><strong>₹{goldZakat}</strong></div>
                </div>
            </section>

            <section className='summary-card-home asset-card silver-card'>
                <h1>Silver Details</h1>
                <div className='asset-list'>
                    {silver.map((item, index) => (
                        <p key={index}>
                            <span>{item.name} · {item.gram} Gram</span>
                            <strong>₹{item.price}</strong>
                        </p>
                    ))}
                </div>
                <div className='asset-totals'>
                    <div><span>Silver Total</span><strong>₹{silverTotal}</strong></div>
                    <div><span>Silver Zakat</span><strong>₹{silverZakat}</strong></div>
                </div>
            </section>

            <section className='summary-card-home overall-card'>
                <h1>Overall Summary</h1>
                <div className='asset-totals'>
                    <div><span>Total Assets</span><strong>₹{grandTotal}</strong></div>
                    <div><span>Total Zakat</span><strong>₹{totalZakat}</strong></div>
                </div>
            </section>
        </div>
    )
}

export default Home
