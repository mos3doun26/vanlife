import income from '../../assets/images/income-graph.png'

export default function Income() {
    const transactionsData = [
        { amount: 720, date: "Jan 3, '23", id: "1" },
        { amount: 560, date: "Dec 12, '22", id: "2" },
        { amount: 980, date: "Dec 3, '22", id: "3" },
    ]
    return (
        <div className="income-page">
            <h1>Income</h1>
            <span>Last <span className="thirty-days">30 days</span></span>
            <span className="income">$2,260</span>
            <img src={income} />

            <div className="transactions-title">
                <h2>Your transactions ({transactionsData.length})</h2>
                <span>Last <span className="thirty-days">30 days</span></span>
            </div>

            <div className='transactions'>
                {
                    transactionsData.map(trans =>
                        <div className='trans'>
                            <span className='amount'>${trans.amount}</span>
                            <span className='date'>{trans.date}</span>
                        </div>
                    )
                }
            </div>
        </div>
    )
}