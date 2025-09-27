import React from 'react'
import { assets } from '../assets/assets'
import Title from '../Components/Title'
import NewsLetterBox from '../Components/NewsLetterBox'

const About = () => {
  return (
    <div>

      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img src={assets.about_img} alt="About Us" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Ecomzone was born out of a passion for innovation and a desire to revolutionize the online shopping experience.</p>
          <p>Since our inception, we've been committed to curating a diverse selection of high-quality products for every lifestyle and budget.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Our mission at Ecomzone is to empower customers with choice, convenience, and confidence when shopping online.</p>
        </div>
      </div>

      <div className='text-4xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-gray-700'>Quality Assurance</b>
          <p>We carefully vet our products to ensure they meet strict quality standards, giving you peace of mind with every purchase.</p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-gray-700'>Convenience</b>
          <p>From browsing to checkout, our platform is designed to make your shopping experience quick, seamless, and enjoyable.</p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-gray-700'>Exceptional Customer Care</b>
          <p>Our dedicated support team is always here to assist you, ensuring satisfaction before, during, and after every order.</p>
        </div>
      </div>

      <NewsLetterBox />

    </div>
  )
}

export default About