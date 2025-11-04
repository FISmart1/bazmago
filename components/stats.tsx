"use client"

export default function StatsSection() {
  return (
    <section className="bg-black mb-[20%]">
      <div className="max-w-6xl mx-auto px-4">
        
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl text-white">
            Angka yang Membuktikan Dampaknya
          </h2>
          <p className="mt-3 text-lg text-gray-300">
            Platform event yang mempermudah pengelolaan, pendaftaran, dan publikasi event secara modern.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-16 text-center">
          
          <div>
            <h3 className="font-extrabold text-6xl sm:text-7xl">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-500"> 120+ </span>
            </h3>
            <p className="mt-3 text-xl font-semibold text-white">Event Terpublikasi</p>
            <p className="text-sm text-gray-400 mt-1">di seluruh kategori</p>
          </div>

          <div>
            <h3 className="font-extrabold text-6xl sm:text-7xl">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-500"> 5400+ </span>
            </h3>
            <p className="mt-3 text-xl font-semibold text-white">Pendaftar Tercatat</p>
            <p className="text-sm text-gray-400 mt-1">dalam berbagai kegiatan</p>
          </div>

          <div>
            <h3 className="font-extrabold text-6xl sm:text-7xl">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-500"> 30+ </span>
            </h3>
            <p className="mt-3 text-xl font-semibold text-white">Penyelenggara Terhubung</p>
            <p className="text-sm text-gray-400 mt-1">komunitas, sekolah & instansi</p>
          </div>

        </div>
      </div>
    </section>
  )
}
