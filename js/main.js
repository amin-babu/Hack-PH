const milestonesData = JSON.parse(data).data;

// load course milestone data
function loadMilestones() {
  const milestones = document.querySelector('.milestones');
  milestones.innerHTML = `${milestonesData.map(function (milestone) {
    return `
        <div class="milestone border-b" id="${milestone._id}">
          <div class="flex">
            <div class="checkbox"><input type="checkbox" onclick="markMilestone(this, ${milestone._id})" /></div>
            <div onclick="openMilestone(this, ${milestone._id})">
              <p>
                ${milestone.name}
                <span><i class="fas fa-chevron-down"></i></span>
              </p>
            </div>
          </div>
          <div class="hidden_panel">
            ${milestone.modules.map(function (module) {
      return `<div class="module border-b">
                      <p>${module.name}</p>
                    </div>`;
    }).join("")}
          </div>
        </div>
    `;
  }).join("")}`;
}

function openMilestone(milestoneElement, id) {
  const currentPanel = milestoneElement.parentNode.nextElementSibling;
  const showPanel = document.querySelector('.show');
  const active = document.querySelector('.active');

  if (active && !milestoneElement.classList.contains('active')) {
    active.classList.remove('active');
  }

  milestoneElement.classList.toggle('active');

  if (!currentPanel.classList.contains('show') && showPanel) {
    showPanel.classList.remove('show');
  }

  currentPanel.classList.toggle('show');
  showMilestone(id);
}

function showMilestone(id) {
  const milestoneImage = document.querySelector('.milestoneImage');
  const title = document.querySelector('.title');
  const details = document.querySelector('.details');

  milestoneImage.style.opacity = "0";
  milestoneImage.src = milestonesData[id].image;
  title.innerText = milestonesData[id].name;
  details.innerText = milestonesData[id].description;
}

const milestoneImage = document.querySelector('.milestoneImage');
milestoneImage.onload = function () {
  this.style.opacity = "1";
}

function markMilestone(checkbox, id) {
  const doneList = document.querySelector('.doneList');
  const milestonesList = document.querySelector('.milestones');
  const item = document.getElementById(id);

  if (checkbox.checked) {
    milestonesList.removeChild(item);
    doneList.appendChild(item);
  } else {
    milestonesList.appendChild(item);
    doneList.removeChild(item);

    // task - do the ordering/sorting
    // reload list

  }
}

loadMilestones();