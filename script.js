function showContact() {
    const pincode = document.getElementById('pincode').value;
    
    // Simple contact database
    const contacts = {
        '500045': 'Public Works Dept: 9876543210 | pwd@example.com',
        '500046': 'Municipal Corporation: 9876543211 | mc@example.com',
        '500047': 'Electricity Board: 9876543212 | eb@example.com'
    };
    
    const resultDiv = document.getElementById('result');
    
    if (contacts[pincode]) {
        resultDiv.innerHTML = `
            <h3>✅ Responsible Authority Found:</h3>
            <p><strong>Contact:</strong> ${contacts[pincode]}</p>
            <p><strong>Location:</strong> Pincode ${pincode}</p>
        `;
        resultDiv.style.display = 'block';
    } else {
        resultDiv.innerHTML = `
            <h3>❌ No contact found for pincode: ${pincode}</h3>
            <p>Try: 500045, 500046, or 500047</p>
        `;
        resultDiv.style.display = 'block';
    }
}
