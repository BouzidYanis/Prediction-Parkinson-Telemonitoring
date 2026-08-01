// Initialisation du Swiper
var swiper = new Swiper('.heroSwiper', {
    slidesPerView: 1,
    spaceBetween: 0,
    speed: 800,
    loop: true,
    autoplay: {
        delay: 5000,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    }
});

// Variable pour le type de prédiction
let currentPredictionType = 'motor';

// Gestion du formulaire
document.getElementById('updrs-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Afficher un indicateur de chargement
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.textContent;
    submitBtn.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Traitement...';
    
    // Collecte des données
    const formData = new FormData(this);
    const data = {
        prediction_type: currentPredictionType
    };
    
    formData.forEach((value, key) => {
        data[key] = parseFloat(value) || value;
    });

    // Envoi au serveur
    fetch('/predict', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Erreur réseau');
        }
        return response.json();
    })
    .then(data => {
        if (data.error) {
            throw new Error(data.error);
        }
        
        // Affichage des résultats
        document.getElementById('result-value').textContent = data.prediction.toFixed(2);
        document.getElementById('confidence-interval').textContent = `Précision: ±${data.confidence.toFixed(2)}`;
        
        let interpretation = "";
        if (currentPredictionType === 'motor') {
            if (data.prediction < 15) interpretation = "Stade précoce - Symptômes légers";
            else if (data.prediction < 30) interpretation = "Stade modéré - Symptômes modérés";
            else interpretation = "Stade avancé - Symptômes sévères";
        } else {
            if (data.prediction < 30) interpretation = "Stade précoce - Impact limité";
            else if (data.prediction < 60) interpretation = "Stade modéré - Impact significatif";
            else interpretation = "Stade avancé - Impact majeur";
        }
        
        document.getElementById('result-details').textContent = interpretation;
        document.getElementById('prediction-result').style.display = 'block';
        
        // Scroll vers le résultat
        document.getElementById('prediction-result').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Erreur lors de la prédiction: ' + error.message);
    })
    .finally(() => {
        submitBtn.textContent = originalBtnText;
    });
});

// Gestion du back to top button
const backToTopBtn = document.querySelector('.back-to-top');

window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('active');
    } else {
        backToTopBtn.classList.remove('active');
    }
});

// Fonction pour retourner en haut
backToTopBtn.addEventListener('click', function(e) {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Menu mobile
document.querySelector('.bars').addEventListener('click', function() {
    // Votre code existant pour le menu mobile
    console.log('Menu mobile cliqué');
});

// Smooth scrolling pour les ancres
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        
        // Cas spécial pour le bouton Accueil (#)
        if (targetId === '#') {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            return;
        }
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Fonction pour afficher le formulaire
function showForm(type) {
    currentPredictionType = type;
    const formTitle = document.getElementById('form-title');
    formTitle.textContent = `Prédiction ${type === 'motor' ? 'Motor UPDRS' : 'Total UPDRS'}`;
    
    document.getElementById('prediction-form').style.display = 'block';
    document.getElementById('prediction-result').style.display = 'none';
    
    // Scroll vers le formulaire
    document.getElementById('prediction-form').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

// Fonction pour réinitialiser le formulaire
function resetForm() {
    document.getElementById('updrs-form').reset();
    document.getElementById('prediction-result').style.display = 'none';
}

// Fonction pour remplir avec des exemples
function fillExampleData() {
    const exampleType = document.getElementById('example-data').value;
    if (!exampleType) return;
    
    const examples = {
        mild: {
            age: 65,
            "Jitter(%)": 0.0035,
            "Jitter(Abs)": 0.000025,
            "Jitter:RAP": 0.0018,
            "Jitter:PPQ5": 0.0016,
            "Jitter:DDP": 0.0054,
            "Shimmer": 0.018,
            "Shimmer(dB)": 0.165,
            "Shimmer:APQ3": 0.0085,
            "Shimmer:APQ5": 0.0092,
            "Shimmer:APQ11": 0.014,
            "Shimmer:DDA": 0.010,
            "NHR": 0.012,
            "HNR": 22.5,
            "RPDE": 0.48,
            "DFA": 0.72,
            "PPE": 0.18,
            "sex": 1
        },
        moderate: {
            age: 72,
            "Jitter(%)": 0.0066,
            "Jitter(Abs)": 0.000034,
            "Jitter:RAP": 0.0040,
            "Jitter:PPQ5": 0.0032,
            "Jitter:DDP": 0.0120,
            "Shimmer": 0.0256,
            "Shimmer(dB)": 0.230,
            "Shimmer:APQ3": 0.0144,
            "Shimmer:APQ5": 0.0131,
            "Shimmer:APQ11": 0.0166,
            "Shimmer:DDA": 0.015,
            "NHR": 0.022,
            "HNR": 19.8,
            "RPDE": 0.56,
            "DFA": 0.65,
            "PPE": 0.28,
            "sex": 1
        }
    };
    
    const data = examples[exampleType];
    for (const [key, value] of Object.entries(data)) {
        const input = document.querySelector(`[name="${key}"]`);
        if (input) input.value = value;
    }
}