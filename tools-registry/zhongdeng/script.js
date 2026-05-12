// 模拟数据
const mockData = {
  '深圳前海': [
    {
      id: '1',
      companyName: '深圳市前海XX商业保理有限公司',
      registrationDate: '2024-01-15',
      registrationType: '初始登记',
      registrationNo: 'A1234567890',
      amount: 50000000,
      description: '应收账款转让登记'
    },
    {
      id: '2',
      companyName: '深圳市前海XX商业保理有限公司',
      registrationDate: '2024-03-20',
      registrationType: '变更登记',
      registrationNo: 'B9876543210',
      amount: 80000000,
      description: '登记信息变更'
    },
    {
      id: '3',
      companyName: '深圳市前海XX商业保理有限公司',
      registrationDate: '2024-06-10',
      registrationType: '展期登记',
      registrationNo: 'C1122334455',
      amount: 80000000,
      description: '登记期限展期'
    }
  ],
  '保理': [
    {
      id: '4',
      companyName: '北京XX国际保理有限公司',
      registrationDate: '2024-02-28',
      registrationType: '初始登记',
      registrationNo: 'D5566778899',
      amount: 30000000,
      description: '应收账款转让登记'
    },
    {
      id: '5',
      companyName: '上海XX商业保理有限公司',
      registrationDate: '2024-04-15',
      registrationType: '初始登记',
      registrationNo: 'E1122334455',
      amount: 100000000,
      description: '应收账款转让登记'
    }
  ],
  '测试': [
    {
      id: '6',
      companyName: '测试保理有限公司',
      registrationDate: '2024-01-01',
      registrationType: '初始登记',
      registrationNo: 'TEST00000001',
      amount: 10000000,
      description: '测试数据'
    }
  ]
};

// DOM元素
const companyNameInput = document.getElementById('companyName');
const searchBtn = document.getElementById('searchBtn');
const btnText = document.getElementById('btnText');
const spinner = document.getElementById('spinner');
const resultSection = document.getElementById('resultSection');
const resultCount = document.getElementById('resultCount');
const resultBody = document.getElementById('resultBody');
const emptyState = document.getElementById('emptyState');
const detailModal = document.getElementById('detailModal');
const modalBody = document.getElementById('modalBody');

// 防抖函数
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// 搜索函数
function search() {
  const keyword = companyNameInput.value.trim();
  
  if (!keyword) {
    alert('请输入企业名称');
    return;
  }

  // 显示加载状态
  searchBtn.disabled = true;
  btnText.textContent = '查询中...';
  spinner.classList.remove('hidden');

  // 模拟API延迟
  setTimeout(() => {
    // 查找匹配的数据
    let results = [];
    Object.keys(mockData).forEach(key => {
      if (keyword.includes(key)) {
        results = [...results, ...mockData[key]];
      }
    });

    // 如果没有精确匹配，返回测试数据
    if (results.length === 0) {
      results = mockData['测试'];
    }

    // 显示结果
    displayResults(results);

    // 恢复按钮状态
    searchBtn.disabled = false;
    btnText.textContent = '查询';
    spinner.classList.add('hidden');
  }, 800);
}

// 显示结果
function displayResults(data) {
  resultSection.classList.remove('hidden');
  
  if (data.length === 0) {
    emptyState.classList.remove('hidden');
    resultBody.innerHTML = '';
    resultCount.textContent = `共找到 0 条登记信息`;
    return;
  }

  emptyState.classList.add('hidden');
  resultCount.textContent = `共找到 ${data.length} 条登记信息`;
  
  resultBody.innerHTML = data.map(item => `
    <tr>
      <td>${item.companyName}</td>
      <td>${item.registrationDate}</td>
      <td>${item.registrationType}</td>
      <td>${item.registrationNo}</td>
      <td><a href="#" class="view-detail" onclick="showDetail('${item.id}')">查看详情</a></td>
    </tr>
  `).join('');
}

// 显示详情弹窗
function showDetail(id) {
  // 查找对应记录
  let record = null;
  Object.values(mockData).forEach(list => {
    const found = list.find(item => item.id === id);
    if (found) record = found;
  });

  if (record) {
    modalBody.innerHTML = `
      <div class="detail-row">
        <span class="detail-label">企业名称</span>
        <span class="detail-value">${record.companyName}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">登记日期</span>
        <span class="detail-value">${record.registrationDate}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">登记类型</span>
        <span class="detail-value">${record.registrationType}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">登记编号</span>
        <span class="detail-value">${record.registrationNo}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">登记金额</span>
        <span class="detail-value">${record.amount ? (record.amount / 10000).toFixed(0) + ' 万元' : '-'}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">登记描述</span>
        <span class="detail-value">${record.description || '-'}</span>
      </div>
    `;
    detailModal.classList.remove('hidden');
  }
}

// 关闭弹窗
function closeModal() {
  detailModal.classList.add('hidden');
}

// 绑定事件
searchBtn.addEventListener('click', search);
companyNameInput.addEventListener('keyup', debounce((e) => {
  if (e.key === 'Enter') {
    search();
  }
}, 300));

// 点击弹窗外部关闭
document.addEventListener('click', (e) => {
  if (e.target === detailModal) {
    closeModal();
  }
});
