"use client"

const Pagination = ({postnbr, setPostnbr, totalnbr}: {postnbr: number, setPostnbr: (postnbr: number) => void, totalnbr: number}) => {
    return(
        <div className="flex justify-center text-black gap-4 cursor-pointer">
            <button onClick={() => setPostnbr(postnbr - 9)} disabled={postnbr <= 9} className="cursor-pointer bg-black text-white px-4 py-2 rounded-lg hover:bg-[#0ED8E2] hover:text-black">Previous</button>
            <button onClick={() => setPostnbr(postnbr + 9)} disabled={postnbr >= totalnbr} className="cursor-pointer bg-black text-white px-4 py-2 rounded-lg hover:bg-[#0ED8E2] hover:text-black">Next</button>
        </div>
    )

}

export default Pagination;