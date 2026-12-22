const members=[
 {name:'Lim Zhi Xian',role:'Executive Officer',icon:'🧑🏻‍💼'},
 {name:'Cynthia Yap Wai Cheng',role:'Manager',icon:'👩🏻‍💼'},
 {name:'Yong Hen Jun',role:'Finance Manager',icon:'🧑🏻‍💻'},
 {name:'Saidatul Natasya Abdullah',role:'Customer Service & Marketing Manager',icon:'👩🏻‍💻'},
 {name:'Michelle Wong Siaw Fang',role:'Media & Publicity',icon:'👩🏻‍🎨'},
 {name:'Liew Yung Wei',role:'Logistics Manager',icon:'🧑🏻‍🔧'},
 {name:'Asrel Eszhan bin Azman',role:'Head Chef & Bartender',icon:'🧑🏻‍🍳'},
 {name:'Nur Natasha Shantty',role:'Assistant Chef & Bartender',icon:'👩🏻‍🍳'}
];
const grid=document.querySelector('#teamGrid'),dlg=document.querySelector('#memberDialog');
members.forEach((m,i)=>{const card=document.createElement('article');card.className='crew-card';card.innerHTML=`<label class="avatar-wrap" title="Choose a member photo"><img class="avatar-photo" alt="Photo of ${m.name}" hidden><span class="avatar">${m.icon} 🦌</span><input class="photo-upload" type="file" accept="image/*" aria-label="Upload photo for ${m.name}"><span class="photo-hint">＋ ADD PHOTO</span></label><b>${m.name}</b><small>${m.role}</small><button class="view" type="button">VIEW ACHIEVEMENT</button>`;const upload=card.querySelector('.photo-upload');upload.addEventListener('change',()=>{const file=upload.files?.[0];if(!file)return;const img=card.querySelector('.avatar-photo');img.src=URL.createObjectURL(file);img.hidden=false;card.querySelector('.avatar').hidden=true;card.querySelector('.photo-hint').textContent='PHOTO ADDED'});card.querySelector('.view').addEventListener('click',()=>{document.querySelector('#dialogContent').innerHTML=`<div class="profile-icon">${m.icon} 🦌</div><h3>${m.name}</h3><p><b>${m.role}</b></p><div class="placeholder"><b>Individual practicum achievement</b><br>Add a specific contribution, task completed, skill learned or result this member is proud of. Replace this note with verified details.</div><p style="font-size:12px;margin-top:12px">Character ${i+1} of 8 · Christmas crew</p>`;dlg.showModal()});grid.append(card)});
document.querySelector('.close').addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
document.querySelectorAll('.photo-slot input[type="file"]').forEach(input=>input.addEventListener('change',()=>{const slot=input.closest('.photo-slot');slot.querySelectorAll('.preview-thumb').forEach(el=>el.remove());[...(input.files||[])].forEach(file=>{if(!file.type.startsWith('image/'))return;const img=document.createElement('img');img.className='preview-thumb';img.alt='Selected preview image';img.src=URL.createObjectURL(file);slot.append(img)});if(input.files?.length)slot.classList.add('has-photo')}));
