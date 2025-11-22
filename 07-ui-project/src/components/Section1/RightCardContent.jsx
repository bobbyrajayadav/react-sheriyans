
import { ArrowRight } from 'lucide-react'

const RightCardContent = (props) => {
  return (
    <div className='h-full w-full absolute top-0 left-0 p-4 flex flex-col justify-between'>
        <h2 className='h-8 w-8 text-1xl font-semibold bg-white rounded-full flex justify-center items-center '>{props.id+1}</h2>
        <div>
          <p className='text-shadow-2xs text-sm leading-normal mb-8 text-white'>Lorem ipsum dolor Dignissimos maiores odit hic delectus maxime, repudiandae quia quod quaerat aut at corrupti </p>
          <div className='flex justify-between'>
            <button style={{backgroundColor: props.color}} className=' text-white font-semibold px-3 py-1 rounded-full'>{props.tag}</button>
            <button style={{backgroundColor: props.color}} className=' text-white font-semibold px-4 py-2 rounded-full'><ArrowRight size={15} /></button>
          </div>
        </div>
      </div>
  )
}

export default RightCardContent
