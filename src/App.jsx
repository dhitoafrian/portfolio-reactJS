import imageData from "./data";
import { listTools, listProject } from "./data";
// import DarkMode from "./components/LightMode";
function App() {
  return (
    <>
      <div className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-6 grid-cols-1">
        <div className="animate__animated animate__fadeInUp animate__delay-3s">
            <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl">
              <img
                src={imageData.IconImage}
                alt="hero image"
                className="w-10 rounded-md"
                loading="lazy"
              />
              <q>
                Orang yang tidak pernah menyerah adalah orang yang tidak pernah
                gagal.
              </q>
            </div>
            <h1 className="text-5xl/tight font-bold mb-6">
              Hi, Saya Dhito Afrian Pramudhtia
            </h1>
            <p className="text-base/loose mb-6 opacity-50">
              Saat ini saya masih bersekolah di SMK, tapi sudah sempat magang di
              industri teknologi. Pengalaman itu membuka wawasan saya tentang
              dunia nyata di bidang programming. Sekarang saya fokus
              mengembangkan skill sebagai Full Stack Web Developer melalui
              project-project pribadi dan eksplorasi teknologi terbaru.
            </p>

          <div className="flex sm:gap-4 gap-2">
            <a
              href="#"
              className="bg-violet-700 text-white p-4 rounded-2xl hover:bg-violet-500 transition-all"
            >
              Download CV <i className="ri-download-line ri-lg"></i>
            </a>
            <a
              href="#Project"
              className="bg-zinc-700 text-white p-4 rounded-2xl hover:bg-zinc-500 transition-all"
            >
              Lihat Project <i className="ri-arrow-down-line ri-lg"></i>
            </a>
          </div>
        </div>
        <img
          src={imageData.HeroImage}
          alt="hero image"
          className="w-[500px] md:ml-auto h-[700px] rounded-br-4xl rounded-bl-4xl animate__animated animate__fadeInRight animate__delay-4s"
          loading="lazy"
        />
      </div>

      {/* About */}
      <div id="About" className="about md:mt-40 mt-20 py-10">
        <div
          className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-800 rounded-2xl"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-once="true"
        >
          <img
            src={imageData.IconImage}
            alt="image"
            className="w-12 rounded-md py-2 sm:hidden"
            loading="lazy"
          />
          <p className="text-base/loose mb-10">
            Saya Dhito Afrian, Full Stack Web Developer yang percaya bahwa
            teknologi adalah alat untuk menyelesaikan masalah nyata. Dengan
            latar belakang di pengembangan web dan pemahaman UI/UX, saya selalu
            melihat project dari dua sisi: logika sistem di belakang layar dan
            kenyamanan pengguna di depan layar. Visi saya sederhana: membangun
            produk digital yang punya dampak, bukan sekadar tren.
          </p>
          <div className="flex justify-between items-center">
            <img
              src={imageData.IconImage}
              alt="image"
              className="w-12 rounded-md sm:block hidden"
            />
            <div className="flex items-center gap-10">
              <div>
                <h1 className="text-4xl mb-1">
                  17<span className="text-violet-500">+</span>
                </h1>
                <p>Project selesai</p>
              </div>
              <div>
                <h1 className="text-4xl mb-1">
                  1<span className="text-violet-500">+</span>
                </h1>
                <p>Pengalaman</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About */}

      {/* tools */}
      <div className="tools md:mt-40 mt-20">
        <h2
          className="text-4xl/snug font-bold mb-6"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-once="true"
        >
          Tools yang dipakai
        </h2>
        <p
          className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 w-full text-base/loose opacity-50"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="200"
          data-aos-once="true"
        >
          Berikut ini adalah beberapa tools yang saya gunakan dalam pembuatan
          project
        </p>

        <div className="tools-box mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
          {listTools.map((tool) => (
            <div
              className="flex items-center gap-2 p-3 border border-zinc-600 rounded-md hover:bg-zinc-800 group"
              key={tool.id}
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay={tool.dad}
              data-aos-once="true"
            >
              <img
                src={tool.gambar}
                alt="tools image"
                className="w-14 bg-zinc-800 p-1 group-hover:bg-zinc-900"
                loading="lazy"
              />
              <div>
                <h2 className="font-bold">{tool.nama}</h2>
                <p className="opacity-50">{tool.ket}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* tools */}

      {/* project */}
      <div id="Project" className="project mt-20 sm:mt-40 py-10">
        <h2
          className="text-center text-4xl font-bold mb-6"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-once="true"
        >
          Project
        </h2>
        <p
          className="text-base/loose text-center opacity-50 mb-10"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="200"
          data-aos-once="true"
        >
          Berikut Beberapa project yang telah saya buat
        </p>
        <div className="project-box mt-10 grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 grid-cols-1 gap-4 ">
          {listProject.map((project) => (
            <div
              className="p-4 border border-zinc-700 rounded-xl hover:bg-zinc-800 
                        transform hover:scale-105 transition-all duration-300"
              key={project.id}
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay={project.dad}
              data-aos-once="true"
            >
              <img
                src={project.gambar}
                alt="project image"
                className="rounded-lg mb-3"
                loading="lazy"
              />
              <div>
                <h2 className="font-bold">{project.nama}</h2>
                <p className="opacity-50">{project.desk}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {project.tools.map((tool, index) => (
                    <span
                      className="bg-zinc-600 py-1 border border-zinc-500 px-4 rounded-md"
                      key={index}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <div className="mt-8">
                  <p className="text-violet-500 font-bold cursor-pointer hover:translate-x-4 transition-all duration-300">
                    Lihat Website{" "}
                    <i className="ri-arrow-right-long-line ri-lg"></i>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* project */}

      {/* contact */}
      <div id="Contact" className="contact mt-20 sm:mt-40">
        <h2
          className="text-center text-4xl font-bold mb-6"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-once="true"
        >
          Contact
        </h2>
        <p
          className="text-base/loose text-center opacity-50 mb-10 "
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="200"
          data-aos-once="true"
        >
          Mari Terhubung dengan saya, silahkan hubungi saya melalui email atau
          media sosial
        </p>

        <form
          action="https://formsubmit.co/dhitoafrian232@gmail.com"
          method="POST"
          className="bg-zinc-800 p-10 xl:w-3/5 lg:w-2/4 md:w-2/3 sm:w-3/4  mx-auto rounded-md"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="400"
          data-aos-once="true"
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-semibold ">
                Nama Lengkap :
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Masukkan nama"
                required
                className="p-2 border border-zinc-500 text-white rounded-md"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-semibold ">
                Email :
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Masukkan nama"
                required
                className="p-2 border border-zinc-500 text-white rounded-md"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="font-semibold ">
                Pesan :
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Masukkan pesan"
                required
                className="p-2 border border-zinc-500 text-white rounded-md"
              />
            </div>
            <div className="button">
              <button
                type="submit"
                className="bg-violet-700 text-white p-2 w-full cursor-pointer rounded-md hover:bg-violet-600 transition all duration-300"
              >
                Kirim Pesan
              </button>
            </div>
          </div>
        </form>
      </div>
      {/* contact */}
    </>
  );
}

export default App;
