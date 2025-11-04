// Minimal JS: prevent default submit for forms in this static demo
document.addEventListener('DOMContentLoaded', function(){
  document.querySelectorAll('form').forEach(function(f){
    f.addEventListener('submit', function(e){
      e.preventDefault();
      alert('Form submission is disabled in this demo. Replace the action attribute to enable processing.');
    });
  });
});
