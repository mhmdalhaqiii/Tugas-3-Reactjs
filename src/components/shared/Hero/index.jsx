export default function Hero(){
    return(
        <div className="row p-4 pb-0 pe-lg-0 pt-lg-5 align-items-center rounded-3 border shadow-lg bg-light">
          <div className="col-lg-7 p-3 p-lg-5 pt-lg-3">
            <h1 className="display-5 fw-bold lh-1 text-body-emphasis">
              Logika Koding: Dari Nol Sampai Bisa
            </h1>
            <p className="lead">
              Panduan praktis untuk membangun pola pikir problem-solving seorang programmer, 
              lengkap dengan contoh kasus nyata dan pembahasan yang mudah dipahami.
            </p>
            <div className="d-grid gap-2 d-md-flex justify-content-md-start mb-4 mb-lg-3">
              <button type="button" className="btn btn-primary btn-lg px-4 me-md-2 fw-bold">Beli Sekarang</button>
              <button type="button" className="btn btn-outline-secondary btn-lg px-4">Detail</button>
            </div>
          </div>
          <div className="col-lg-4 offset-lg-1 p-0 overflow-hidden shadow-lg rounded">
            <img
              className="rounded-lg-3 img-fluid"
              src="https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29kaW5nJTIwc2V0dXB8ZW58MHx8MHx8fDA%3D"
              alt="Coding Book"
            />
          </div>
        </div>
    );
} 