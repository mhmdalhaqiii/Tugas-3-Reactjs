export default function ProductList(){
    return(
         <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
      
      {/* Card 1 */}
      <div className="col">
        <div className="card shadow-sm">
          <img 
            src="/cc.png" 
            className="card-img-top fixed-img" 
            alt="Book 1"
          />
          <div className="card-body">
            <p className="card-text">
              “Clean Code” karya Robert C. Martin – Panduan wajib bagi setiap programmer untuk menulis kode yang rapi dan mudah dipahami.
            </p>
            <div className="d-flex justify-content-between align-items-center">
              <div className="btn-group">
                <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                <button type="button" className="btn btn-sm btn-outline-secondary">Buy</button>
              </div>
              <small className="text-body-secondary">Best Seller</small>
            </div>
          </div>
        </div>
      </div>

      {/* Card 2 */}
      <div className="col">
        <div className="card shadow-sm">
          <img 
            src="/tpp.png" 
            className="card-img-top fixed-img" 
            alt="Book 2"
          />
          <div className="card-body">
            <p className="card-text">
              “The Pragmatic Programmer” – Buku legendaris dengan tips praktis untuk meningkatkan kualitas coding Anda.
            </p>
            <div className="d-flex justify-content-between align-items-center">
              <div className="btn-group">
                <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                <button type="button" className="btn btn-sm btn-outline-secondary">Buy</button>
              </div>
              <small className="text-body-secondary">Trending</small>
            </div>
          </div>
        </div>
      </div>

      {/* Card 3 */}
      <div className="col">
        <div className="card shadow-sm">
          <img 
            src="/ejs.png" 
            className="card-img-top fixed-img" 
            alt="Book 3"
          />
          <div className="card-body">
            <p className="card-text">
              “Introduction to Algorithms” – Referensi klasik untuk memahami dasar-dasar algoritma dengan penjelasan detail.
            </p>
            <div className="d-flex justify-content-between align-items-center">
              <div className="btn-group">
                <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                <button type="button" className="btn btn-sm btn-outline-secondary">Buy</button>
              </div>
              <small className="text-body-secondary">Top Rated</small>
            </div>
          </div>
        </div>
      </div>

    </div>
    );
}