import React from 'react'
import Image from 'next/image'

function page() {
  return (
    <div>

      <div className='bg-white h-full'></div>

      <div className='flex'>
        <Image src="/Assets/logoTelkom.png" alt="Logo Telkom" width={80} height={80} style={{ objectFit: 'contain' }} />
        <h1 className='text-gray-900 text-2xl font-bold mt-5'>SMK TELKOM MAKASSAR</h1>
        <div className='flex ml-auto mr-10'>
          <Image src="/Assets/ppbiruorang.png" alt="gambar" width={60} height={50} style={{ objectFit: 'contain' }} />
          <h1 className='text-gray-900 text-2xl font-bold mt-5 ml-3'>Oktavianto</h1>
          <h1 className='text-gray-900 text-2xl font-bold mt-5 ml-3'>⏷</h1>
        </div>
      </div>

      <div className='flex justify-between'>
        {/* kotak 1 */}
        <div className='bg-white h-40 w-160 rounded-2xl shadow-2xl ml-5'>
          <div className='bg-[#d7dff8] h-10 w-160 rounded-t-lg pt-1.5 pl-5 flex'>
            <h1 className='text-gray-800 font-semibold '>📢 Jurnal Mengajar</h1>
            <div className='flex ml-auto mr-5'>
              <select className="border border-gray-800 rounded-md h-7 w-30 text-sm font-normal text-gray-800">
                <option>XI RPL 4</option>
                <option>XI RPL 3</option>
                <option>XI RPL 2</option>
                <option>XI RPL 2</option>
              </select>
              <input type="date" defaultValue="2025-09-29" className="border border-gray-800 rounded-md h-7 w-35 text-sm font-normal text-gray-800 ml-2" />
            </div>
          </div>
          <div className='flex mt-1.5'>
            <h1 className='text-gray-900 font-bold text-xl ml-20'>Status Kehadiran</h1>
            <h1 className='text-gray-900 font-bold text-xl ml-40'>Status Jurnal</h1>
          </div>
          <div className='flex mt-3'>
            <h1 className='text-gray-600 font-bold text-4xl ml-25'>0</h1>
            <h1 className='text-gray-600 font-bold text-4xl ml-20'>0</h1>
            <h1 className='text-gray-600 font-bold text-4xl ml-30'>0</h1>
            <h1 className='text-gray-600 font-bold text-4xl ml-20'>0</h1>
            <h1 className='text-gray-600 font-bold text-4xl ml-20'>0</h1>
          </div>
          <div className='flex'>
            <h1 className='text-gray-900 font-semibold text-xs ml-24'>Hadir</h1>
            <h1 className='text-gray-900 font-semibold ml-13 text-xs'>Tidak Hadir</h1>
            <h1 className='text-gray-900 font-semibold ml-23 text-xs'>Belum</h1>
            <h1 className='text-gray-900 font-semibold ml-18 text-xs'>Draft</h1>
            <h1 className='text-gray-900 font-semibold ml-16.5 text-xs'>Simpan</h1>
          </div>
        </div>

        {/* kotak 2 */}
        <div className='bg-white h-40 w-100 shadow-2xl rounded-2xl mr-auto ml-5 flex'>
          <div className='justify-center mt-15 text-xs ml-20'>
            <h1 className='text-gray-800 font-bold font-sans text-center'>Guru Terbaik</h1>
            <h1 className='text-gray-400 font-bold font-sans text-center italic'>Belum ada guru terbaik</h1>
          </div>
          <Image src="/Assets/lgoppguru.png" alt="gambar" width={70} height={70} style={{ objectFit: 'contain' }} className='ml-5' />
        </div>

        <div className='bg-white shadow-2xl h-200 w-80 rounded-2xl mr-auto'></div>

    
      </div>
      <div className='flex justify-between'>

        {/* kotak 3 */}
        <div className='bg-white shadow-2xl h-130 ml-5 mt-5 w-180 rounded-2xl'>
          <div className='bg-[#d7dff8] h-10 w-180 rounded-t-lg pt-1.5 pl-5 flex'>
            <h1 className='text-gray-800 font-semibold'>📢 Aplikasi</h1>
          </div>
          <div className='flex gap-10 justify-center mt-50'>
            <div className='bg-[#30385b] h-15 w-15 rounded-md'>
              <h1 className='text-center text-3xl mt-2.5'>📑</h1>
            </div>
            <div className='bg-[#30385b] h-15 w-15 rounded-md'>
              <h1 className='text-center text-3xl mt-2.5'>💯</h1>
            </div>
            <div className='bg-[#30385b] h-15 w-15 rounded-md'>
              <h1 className='text-center text-3xl mt-2.5'>📖</h1>
            </div>
            <div className='bg-[#30385b] h-15 w-15 rounded-md'>
              <h1 className='text-center text-3xl mt-2.5'>📋</h1>
            </div>
            <div className='bg-[#30385b] h-15 w-15 rounded-md'>
              <h1 className='text-center text-3xl mt-2.5'>📚</h1>
            </div>
          </div>
            <div className='flex'>
              <div>
              <h1 className='text-black font-semibold text-xs font-sans mt-1.5 ml-33.5'>JURNAL</h1>
              <h1 className='text-black font-semibold font-sans text-xs ml-31'>MENGAJAR</h1>
              </div>
              <h1 className='text-black font-semibold text-xs font-sans mt-1.5 ml-13.5'>NILAI</h1>
              <h1 className='text-black font-semibold text-xs font-sans mt-1.5 ml-13.5'>AKADEMIK</h1>
              <h1 className='text-black font-semibold text-xs font-sans mt-1.5 ml-10'>PRESENSI</h1>
              <h1 className='text-black font-semibold text-xs font-sans mt-1.5 ml-12.5'>RAPOR</h1>
            </div>

        </div>

        {/* kotak 4 */}
        <div className='bg-white shadow-2xl h-130 w-80 mt-5 rounded-2xl mr-auto ml-5'>
          <div className='bg-[#d7dff8] h-10 w-80 rounded-t-lg pt-1.5 pl-5 flex'>
            <h1 className='text-gray-800 font-semibold'>📢 News</h1>
          </div>
          <div className='bg-gradient-to-b from-[#006aff] to-[#00d9ff] h-50 w-75 rounded-md mt-2 ml-2.5 
                  flex items-center justify-center'>
            <div className='bg-white h-30 w-60 rounded-md'>
              <h1 className='text-[#24b4b7] font-bold font-sans text-center mt-3'>APLIKASI CUTI TERBARU</h1>
              <h1 className='text-[#24b4b7] text-xs font-sans text-center '>────୨ৎ────</h1>
              <div className='bg-[#24b4b7] h-6 w-50 rounded-md ml-5 hover:bg-[#1fa1a3] transition flex items-center justify-center hover:scale-105'>
                <h1 className='text-white text-xs text-center font-semibold '>🔗 Link download</h1>
              </div>
              <h1 className='text-[#24b4b7] font-normal font-sans text-xs text-center mt-2'>Ayo daftarkan diri anda yah</h1>
            </div>
          </div>
          <h1 className='text-gray-900 font-semibold font-sans mt-2 ml-2'>Aplikasi Cuti 3.0</h1>
          <div className='bg-gray-200 h-[1] w-80 mt-1'></div>
          <h1 className='text-gray-400 font-semibold font-sans text-xs mt-2 ml-2'>Kami informasikan bahwa aplikasi CUTI telah</h1>
          <h1 className='text-gray-400 font-semibold font-sans text-xs ml-2'>diperbarui ke Versi 3.0. Pembaruan ini dilakukan</h1>
          <h1 className='text-gray-400 font-semibold font-sans text-xs ml-2'>untuk menyesuaikan sistem dengan kebijakan cuti...</h1>
          <div className='bg-gray-200 h-[1] w-80 mt-3'></div>
          <h1 className='text-gray-400 font-semibold font-sans text-xs mt-2 ml-2'>● 6 hari yang lalu</h1>
        </div>


      </div>





    </div>
  )
}

export default page
