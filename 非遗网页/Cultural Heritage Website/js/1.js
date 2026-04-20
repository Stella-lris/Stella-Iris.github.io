// Supabase配置
const supabaseUrl = '你的Project URL';
const supabaseKey = '你的anon/public key';

// 初始化Supabase客户端
const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

// Vue应用
const { createApp } = Vue;

createApp({
    data() {
        return {
            submissions: [],
            newSubmission: {
                name: '',
                email: '',
                content: ''
            },
            isLoading: true
        };
    },
    async mounted() {
        await this.loadSubmissions();
    },
    methods: {
        async loadSubmissions() {
            try {
                const { data, error } = await supabaseClient
                    .from('submissions')
                    .select('*')
                    .order('created_at', { ascending: false });
                
                if (error) throw error;
                this.submissions = data;
            } catch (error) {
                console.error('加载数据失败:', error);
            } finally {
                this.isLoading = false;
            }
        },
        
        async submitForm(event) {
            event.preventDefault();
            
            if (!this.newSubmission.name || !this.newSubmission.content) {
                alert('请填写必填项');
                return;
            }
            
            try {
                const { data, error } = await supabaseClient
                    .from('submissions')
                    .insert([{
                        name: this.newSubmission.name,
                        email: this.newSubmission.email,
                        content: this.newSubmission.content
                    }]);
                
                if (error) throw error;
                
                // 清空表单
                this.newSubmission = { name: '', email: '', content: '' };
                
                // 重新加载数据
                await this.loadSubmissions();
                
                alert('提交成功！');
            } catch (error) {
                console.error('提交失败:', error);
                alert('提交失败，请稍后重试');
            }
        },
        
        formatDate(dateString) {
            return new Date(dateString).toLocaleString('zh-CN');
        }
    }
}).mount('#app');