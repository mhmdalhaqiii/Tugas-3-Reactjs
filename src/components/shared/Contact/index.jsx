export default function Contact(){
    return(
    <>
    <h2 className="text-center mb-4 fw-bold">Contact Us</h2>
        <div className="row">
          <div className="col-md-6">
            <form>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">Nama</label>
                <input type="text" className="form-control" id="name" placeholder="Masukkan nama Anda"/>
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email</label>
                <input type="email" className="form-control" id="email" placeholder="nama@email.com"/>
              </div>
              <div className="mb-3">
                <label htmlFor="message" className="form-label">Pesan</label>
                <textarea className="form-control" id="message" rows="4" placeholder="Tuliskan pesan Anda"></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Kirim</button>
            </form>
          </div>
          <div className="col-md-6">
            <h5>Alamat Kami</h5>
            <p>Jl. Pendidikan No.45, Palembang, Indonesia</p>
            <p>Email: support@tokobuku.com</p>
            <p>Telp: +62 812 3456 7890</p>
            <iframe
              title="Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31805.56307164834!2d104.7292103!3d-2.9760738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e3b75e7f15b1dfd%3A0x3039d80b220c8f0!2sPalembang!5e0!3m2!1sid!2sid!4v1706517890102"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy">
            </iframe>
          </div>
        </div>
    </>
    );
}