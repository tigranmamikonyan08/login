import './LeftPanel.css'

type LeftPanelProps = {
  txt1: string,
  txt2: string
}

const LeftPanel = ({txt1,txt2}:LeftPanelProps) =>{
  return (
    <div className='leftPanel'>
      <p>{txt1}</p>
      <h2>{txt2}</h2>
    </div>
  )
}

export default LeftPanel