
import './App.css'
import  {Paragraph}  from './component/ui/Paragraph'
function App() {


  return (
    <>
      <section id="center" className='flex justify-center items-center h-100 pt-20 m-20'>
      
        <div className=' flex-wrap '>
  
          <Paragraph variant={'default'} size={'default'}>cva is a privately-maintained free open-source project.</Paragraph>
          <Paragraph variant={'success'} size={'sm'}>cva is a privately-maintained free open-source project.</Paragraph>
          <Paragraph variant={'error'} size={'md'}>cva is a privately-maintained free open-source project.</Paragraph>
          <Paragraph variant={'default'} size={'lg'}>cva is a privately-maintained free open-source project.</Paragraph>
          <Paragraph variant={'success'} size={'xl'}>cva is a privately-maintained free open-source project.</Paragraph>
          <Paragraph variant={'error'} size={'xxl'}>cva is a privately-maintained free open-source project.</Paragraph>
          <Paragraph variant={'error'} size={'xxl'}><span>cva is a privately-maintained free open-source project.</span>
          </Paragraph>

        </div>

      </section>



  

   
    </>
  )
}

export default App
