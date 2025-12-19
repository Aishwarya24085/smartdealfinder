import BestDeal from "./BestDeal"
import DealList from "./DealList"

import './BestDeal.css'
import './DealList.css'
import NetEffectivePrice from "./NetEffectivePrice"


export default function Main(){
    return(
        <>
            <BestDeal/>
            <DealList/>
            <NetEffectivePrice/>
        </>
    )
}