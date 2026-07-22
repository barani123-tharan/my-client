import Link from 'next/link';

export default function BloodArtGuide() {
  return (
    <main className="bg-warm" style={{ minHeight: '100vh', padding: '20px', paddingBottom: '80px' }}>
      
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', paddingTop: '40px', paddingBottom: '40px' }}>
        <h1 style={{ fontFamily: 'serif', fontSize: '2.5rem', fontWeight: 800, marginBottom: '20px', lineHeight: 1.2 }}>
          Custom Blood art -<br/>A Unique Gift !
        </h1>
        <h2 style={{ fontFamily: 'serif', fontSize: '1.8rem', fontWeight: 700, marginBottom: '15px' }}>
          Order Your Blood Art Portrait Online
        </h2>
        <p style={{ fontSize: '1.1rem', marginBottom: '30px' }}>
          Handmade blood art works delivered across Telugu states
        </p>
        
        <button style={{ 
          background: 'transparent', 
          border: '1px solid black', 
          padding: '12px 24px',
          fontSize: '1rem',
          cursor: 'pointer',
          marginBottom: '40px'
        }}>
          Read How to order
        </button>

        <div style={{ textAlign: 'left', lineHeight: 1.8, fontSize: '1.05rem', color: '#222' }}>
          <p className="mb-6">
            Looking for a handmade blood art photo frame? I create custom blood art that transforms your memories into a masterpiece.
          </p>
          <p className="mb-10">
            I specialize in creating powerful blood art photo frame, one-of-a-kind Blood Art using 4-5 ml of blood. My handmade portraits, whether in blood, pencil, color pencil, or watercolor, turn emotions into timeless artworks.
          </p>
          
          <hr style={{ borderTop: '1px solid #ddd', margin: '40px 0' }}/>

          {/* Blood Art Gallery Section */}
          <div style={{ marginBottom: '60px', textAlign: 'center' }}>
            <h3 style={{ fontFamily: 'serif', fontSize: '2rem', fontWeight: 800, marginBottom: '15px' }}>
              Blood Art Gallery by B1 Solutions
            </h3>
            <p style={{ fontStyle: 'italic', color: '#666', marginBottom: '30px', fontSize: '0.95rem', lineHeight: '1.5' }}>
              Each portrait in this gallery is uniquely handcrafted in the blood art style by B1 Solutions. Designed with emotion and precision, these artwork turn memories into meaningful frames.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
              <img src="/sample_blood.jpg" alt="Blood Art Sample 1" style={{ width: '100%', height: 'auto', border: '1px solid #ddd', padding: '10px', background: 'white' }} />
              <img src="/sample_blood.jpg" alt="Blood Art Sample 2" style={{ width: '100%', height: 'auto', border: '1px solid #ddd', padding: '10px', background: 'white', filter: 'brightness(0.95)' }} />
              <img src="/sample_blood.jpg" alt="Blood Art Sample 3" style={{ width: '100%', height: 'auto', border: '1px solid #ddd', padding: '10px', background: 'white', filter: 'brightness(1.05)' }} />
            </div>
          </div>

          <hr style={{ borderTop: '1px solid #ddd', margin: '40px 0' }}/>

          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '20px', textAlign: 'center' }}>
            How to Order a Blood Art Portrait from B1 Solutions
          </h3>
          
          <p style={{ marginBottom: '30px' }}>
            Ordering a blood art portrait is a very personal and emotional process. To ensure quality and care, we follow a detailed step-by-step system. Please read this page carefully to understand how to book your artwork and how to send your blood sample safely.
          </p>

          <h4 style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: '30px', marginBottom: '10px' }}>Step-by-Step Process</h4>
          
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #ddd', marginBottom: '20px' }}>
            <h5 style={{ fontWeight: 600, color: 'var(--accent-color)' }}>Step 1: Book in Advance</h5>
            <p>Please contact B1 Solutions and book your order 7–10 days in advance. Each artwork is handcrafted and takes time to complete with care and emotion.</p>
          </div>

          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #ddd', marginBottom: '20px' }}>
            <h5 style={{ fontWeight: 600, color: 'var(--accent-color)' }}>Step 2: Collect Blood in EDTA Tube</h5>
            <p>Visit a nearby diagnostic lab and ask for 3–5ml of blood to be collected in a purple-top EDTA tube (commonly used for blood tests). This is important for the art to work properly.</p>
            <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
              <li>The tube is sealed well</li>
              <li>Packed securely to prevent leaks</li>
            </ul>
          </div>

          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #ddd', marginBottom: '20px' }}>
            <h5 style={{ fontWeight: 600, color: 'var(--accent-color)' }}>Step 3: Courier the Blood Sample to This Address</h5>
            <div style={{ background: '#f5f5f5', padding: '15px', marginTop: '10px', borderRadius: '4px' }}>
              <strong>B1 Solutions</strong><br/>
              21-14/1, Tummalova Vinayakudi Gudi Pakkana<br/>
              Devi Chowk - Papermill Road<br/>
              Ramamachandra Rao Peta, Rajahmundry<br/>
              Phone/WhatsApp: 7806968106
            </div>
            <p style={{ marginTop: '10px' }}>You can also WhatsApp your photo separately or include a printed photo with the package.</p>
          </div>

          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #ddd', marginBottom: '20px' }}>
            <h5 style={{ fontWeight: 600, color: 'var(--accent-color)' }}>Step 4: Artwork Creation Begins</h5>
            <p>Once the blood and reference photo are received, B1 Solutions will begin working on your custom blood painting art.</p>
            <p>Completion time depends on:</p>
            <ul style={{ paddingLeft: '20px' }}>
              <li>Sheet size,</li>
              <li>Number of persons in the image</li>
              <li>Detailing required</li>
            </ul>
          </div>

          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #ddd', marginBottom: '20px' }}>
            <h5 style={{ fontWeight: 600, color: 'var(--accent-color)' }}>Step 5: Delivery to Your Address</h5>
            <p>Once completed and framed, the portrait will be safely packed and sent to your address via courier. You’ll get tracking details after dispatch.</p>
          </div>

          <hr style={{ borderTop: '1px solid #ddd', margin: '40px 0' }}/>

          <h4 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '15px' }}>Frequently Asked Questions</h4>
          
          <div style={{ marginBottom: '15px' }}>
            <strong style={{ display: 'block', marginBottom: '5px' }}>Q: Is it safe to courier blood?</strong>
            <p>Yes, when packed in an EDTA tube, it’s perfectly safe and commonly done.</p>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <strong style={{ display: 'block', marginBottom: '5px' }}>Q: Can I send from any city?</strong>
            <p>Yes! Clients from all over India send their samples and receive the artwork by courier.</p>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <strong style={{ display: 'block', marginBottom: '5px' }}>Q: What type of blood tube is required?</strong>
            <p>Only a purple-top EDTA tube (available in most labs).</p>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <strong style={{ display: 'block', marginBottom: '5px' }}>Q: Do I have to visit in person?</strong>
            <p>No need. You can courier the sample and contact B1 Solutions by WhatsApp.</p>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <strong style={{ display: 'block', marginBottom: '5px' }}>Q: Can I get a frame or custom size?</strong>
            <p>Yes, you can choose framing options during booking.</p>
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <a href="https://wa.me/917806968106" className="btn-primary" style={{ display: 'inline-block', textDecoration: 'none', maxWidth: '300px' }}>
              Click here to WhatsApp B1 Solutions
            </a>
          </div>

        </div>
      </div>
    </main>
  );
}
